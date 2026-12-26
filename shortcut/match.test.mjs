import { test } from "node:test";
import assert from "node:assert/strict";
import { actions as a, CONDITION } from "shortcutkit";
import { makeShortcut } from "./match.mjs";

const plist = makeShortcut().toPlist();
const steps = plist.WFWorkflowActions.map(action => ({
  id: action.WFWorkflowActionIdentifier, ...action.WFWorkflowActionParameters,
}));
const find = (id, match = () => true) => {
  const step = steps.find(step => step.id === id && match(step));
  assert.ok(step, "Missing action " + id);
  return step;
};
const between = (start, end) => steps.slice(steps.indexOf(start) + 1, steps.indexOf(end));

test("the share sheet bypasses all menus and never zips, shares or uploads", () => {
  assert.deepEqual(plist.WFWorkflowTypes, ["ActionExtension"]);
  const input = find(a.conditional, s => s.WFInput?.Variable.Value.Type === "ExtensionInput");
  assert.equal(input.WFCondition, CONDITION.has_any_value);
  const branch = mode => find(a.conditional, s =>
    s.GroupingIdentifier === input.GroupingIdentifier && s.WFControlFlowMode === mode);
  const shared = between(input, branch(1));
  assert.deepEqual(shared.map(s => s.id), [a.setvariable]);
  assert.equal(shared[0].WFInput.Value.Type, "ExtensionInput");
  const interactive = between(branch(1), branch(2));
  for (const step of steps) {
    if ([a.choosefrommenu, a.selectphoto, a.file_delete, a.showresult].includes(step.id)) {
      assert.ok(interactive.includes(step));
    }
    assert.doesNotMatch(step.id, /zip|share|upload|http|download|deletephotos|savetocameraroll/i);
  }
});

test("photos are saved as labeled JPEGs in the folder configured at install", () => {
  const [question] = plist.WFWorkflowImportQuestions;
  const folder = steps[question.ActionIndex];
  assert.equal(folder.id, a.file_createfolder);
  assert.equal(question.ParameterKey, "WFFolder");
  assert.equal(folder.WFFilePath, "BeliMatch");
  const save = find(a.documentpicker_save);
  assert.equal(save.WFAskWhereToSave, false);
  assert.equal(save.WFFolder.Value.OutputUUID, folder.UUID);
  const named = find(a.setitemname);
  assert.equal(save.WFInput.Value.OutputUUID, named.UUID);
  const jpeg = find(a.image_convert);
  assert.equal(named.WFInput.Value.OutputUUID, jpeg.UUID);
  assert.equal(jpeg.WFImageFormat, "JPEG");
  assert.equal(jpeg.WFImagePreserveMetadata, false);
  assert.equal(jpeg.WFInput.Value.OutputUUID, find(a.image_combine).UUID);
  const label = find(a.overlaytext);
  const source = JSON.stringify(steps.slice(0, steps.indexOf(label)));
  for (const field of ["Name", "Date Taken", "Latitude", "Longitude", "GPS unavailable", "Time unavailable"]) {
    assert.ok(source.includes(field), field);
  }
});

test("clear uses only verified files from the queue and never descends into subfolders", () => {
  const clear = find(a.choosefrommenu, s => s.WFMenuItemTitle === "Clear queue");
  const end = find(a.choosefrommenu, s => s.WFControlFlowMode === 2);
  const actions = between(clear, end);
  const folder = find(a.file_getfoldercontents);
  assert.equal(folder.WFFolder.Value.OutputUUID, find(a.file_createfolder).UUID);
  assert.equal(folder.Recursive, false);
  const filter = find(a.filter_files);
  assert.equal(filter.WFContentItemInputParameter.Value.OutputUUID, folder.UUID);
  const loop = find(a.repeat_each, s => s.WFInput?.Value.OutputUUID === filter.UUID);
  const checksum = find(a.hash, s => actions.includes(s));
  assert.equal(checksum.WFInput.Value.VariableName, "Repeat Item");
  assert.equal(checksum.WFHashType, "SHA256");
  const compare = find(a.conditional, s => s.WFCondition === CONDITION.is);
  const endCheck = find(a.conditional, s =>
    s.GroupingIdentifier === compare.GroupingIdentifier && s.WFControlFlowMode === 2);
  assert.ok(between(loop, compare).includes(checksum));
  const remove = find(a.file_delete);
  assert.equal(remove.WFDeleteImmediatelyDelete, false);
  assert.equal(remove.WFInput.Value.VariableName, "Queued copies");
  assert.deepEqual(steps.filter(s => s.WFVariableName === "Queued copies"), between(compare, endCheck));
  assert.equal(between(compare, endCheck)[0].WFInput.Value.VariableName, "Repeat Item");
  assert.ok(actions.includes(remove));
  assert.equal(actions.at(-1).id, a.exit);
});

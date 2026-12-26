import {
  Shortcut, actions as a, ref, repeatItem, shortcutInput, text, variable, where,
} from "shortcutkit";

// Resolve the local parent once at install. Never ship a device-specific folder bookmark.
class BeliMatch extends Shortcut {
  toPlist() {
    const plist = super.toPlist();
    plist.WFWorkflowImportQuestions = [{
      Category: "Parameter",
      ActionIndex: 0,
      ParameterKey: "WFFolder",
      Text: "Choose On My iPhone. BeliMatch will create its own folder here for labeled copies.",
    }];
    return plist;
  }
}

export function makeShortcut() {
  const s = new BeliMatch("BeliMatch", {
    types: ["ActionExtension"], inputClasses: ["WFImageContentItem", "WFPhotoMediaContentItem"],
    color: "DarkOrange",
  });
  const output = (action, params) => ref(s.action(action, params));
  const set = (name, value) => s.action(a.setvariable, { WFVariableName: name, WFInput: value });
  const append = (name, value) => s.action(a.appendvariable, { WFVariableName: name, WFInput: value });
  const line = (...parts) => output(a.gettext, { WFTextActionText: text(...parts) });
  const detail = key => output(a.properties_images, {
    WFInput: repeatItem(), WFContentItemPropertyName: key,
  });
  const digest = file => output(a.hash, { WFInput: file, WFHashType: "SHA256" });
  const folder = output(a.file_createfolder, { WFFilePath: "BeliMatch" });

  // Photos → Share goes straight to Add. Only a direct launch can reach cleanup.
  const shared = s.if(shortcutInput(), "has_any_value");
  set("Selection", shortcutInput());
  s.otherwise(shared);
  const add = "Add photos";
  const clear = "Clear queue";
  const menu = s.chooseFromMenu("BeliMatch", [add, clear]);
  s.menuItem(menu, add);
  set("Selection", output(a.selectphoto, {
    WFSelectMultiplePhotos: true, WFPhotoPickerTypes: ["Images", "Live Photos"],
  }));
  s.menuItem(menu, clear);
  const contents = output(a.file_getfoldercontents, { WFFolder: folder, Recursive: false });
  const candidates = output(a.filter_files, {
    WFContentItemInputParameter: contents,
    WFContentItemFilter: where(["Name", "begins_with", "BeliMatch-"], ["File Extension", "is", "jpg"]),
  });
  // A matching prefix alone is insufficient. Check the file against its content-derived name.
  const check = s.repeatEach(candidates);
  const stem = output(a.text_replace, {
    WFInput: output(a.getitemname, { WFInput: repeatItem() }),
    WFReplaceTextFind: "\\.jpg$", WFReplaceTextReplace: "", WFReplaceTextRegularExpression: true,
  });
  const expected = line("BeliMatch-", digest(repeatItem()));
  const ours = s.if(stem, "is", expected);
  append("Queued copies", repeatItem());
  s.endIf(ours);
  s.endRepeatEach(check);
  const any = s.if(variable("Queued copies"), "has_any_value");
  s.action(a.file_delete, { WFInput: variable("Queued copies"), WFDeleteImmediatelyDelete: false });
  s.otherwise(any);
  s.action(a.showresult, { Text: "No BeliMatch copies to clear." });
  s.endIf(any);
  s.action(a.exit);
  s.endMenu(menu);
  s.endIf(shared);
  const empty = s.if(variable("Selection"), "has_no_value");
  s.action(a.exit);
  s.endIf(empty);

  // A separate footer keeps clues visible without covering the food.
  const pixel = output(a.base64encode, {
    WFEncodeMode: "Decode", WFInput: line("R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="),
  });
  const footer = output(a.image_resize, {
    WFImage: pixel, WFImageResizeKey: "Size", WFImageResizeWidth: 1440, WFImageResizeHeight: 192,
  });
  const photos = s.repeatEach(variable("Selection"));
  const name = detail("Name");
  const date = detail("Date Taken");
  const dated = s.if(date, "has_any_value");
  set("Taken", output(a.format_date, {
    WFDate: date, WFDateFormatStyle: "ISO 8601", WFISO8601IncludeTime: true,
  }));
  s.otherwise(dated);
  set("Taken", line("Time unavailable"));
  s.endIf(dated);

  const location = detail("Location");
  const located = s.if(location, "has_any_value");
  function coordinate(key) {
    const number = output(a.properties_locations, {
      WFInput: location, WFContentItemPropertyName: key,
    });
    const formatted = output(a.format_number, { WFNumber: number, WFNumberFormatDecimalPlaces: 6 });
    return output(a.text_replace, {
      WFInput: formatted, WFReplaceTextFind: ",", WFReplaceTextReplace: ".",
    });
  }
  const lat = coordinate("Latitude");
  const lon = coordinate("Longitude");
  set("GPS", line("Lat ", lat, "   Lon ", lon));
  s.otherwise(located);
  set("GPS", line("GPS unavailable"));
  s.endIf(located);

  const shortName = output(a.text_replace, {
    WFInput: name, WFReplaceTextFind: "^(.{16}).+$", WFReplaceTextReplace: "$1…",
    WFReplaceTextRegularExpression: true,
  });
  const caption = line(shortName, "  ", variable("Taken"), "\n", variable("GPS"));
  const labeled = output(a.overlaytext, {
    WFImage: footer, WFText: caption, WFTextPosition: "Center",
    WFSizingMethod: "Absolute", WFFontSize: 48, WFTextBoxWidth: 1400,
  });
  const resized = output(a.image_resize, {
    WFImage: repeatItem(), WFImageResizeKey: "Size", WFImageResizeWidth: 1440,
  });
  set("Photo and caption", resized);
  append("Photo and caption", labeled);
  const combined = output(a.image_combine, {
    WFInput: variable("Photo and caption"), WFImageCombineMode: "Vertically",
  });
  const copy = output(a.image_convert, {
    WFInput: combined, WFImageFormat: "JPEG", WFImageCompressionQuality: 0.87,
    WFImagePreserveMetadata: false,
  });
  const file = output(a.setitemname, {
    WFInput: copy, WFName: text("BeliMatch-", digest(copy), ".jpg"),
  });
  s.action(a.documentpicker_save, {
    WFInput: file, WFFolder: folder, WFAskWhereToSave: false, WFSaveFileOverwrite: true,
  });
  s.endRepeatEach(photos);
  s.action(a.exit);
  return s;
}

import { readFileSync } from "node:fs";
import {
  Shortcut, actions as a, currentDate, ref, repeatIndex, repeatItem,
  shortcutInput, text, variable,
} from "shortcutkit";

export function makeShortcut() {
  const s = new Shortcut("BeliMatch", {
    types: ["ActionExtension"], inputClasses: ["WFImageContentItem"], color: "DarkOrange",
  });
  const output = (action, params) => ref(s.action(action, params));
  const set = (name, value) => s.action(a.setvariable, { WFVariableName: name, WFInput: value });
  const append = (name, value) => s.action(a.appendvariable, { WFVariableName: name, WFInput: value });
  const line = (...parts) => output(a.gettext, { WFTextActionText: text(...parts) });
  const detail = key => output(a.properties_images, {
    WFInput: repeatItem(), WFContentItemPropertyName: key,
  });
  const jpeg = image => output(a.image_convert, {
    WFInput: image, WFImageFormat: "JPEG", WFImageCompressionQuality: 0.87,
    WFImagePreserveMetadata: false,
  });

  // Launch from Photos, or use the picker if the share sheet omitted location.
  const shared = s.if(shortcutInput(), "has_any_value");
  set("Selection", shortcutInput());
  s.otherwise(shared);
  set("Selection", output(a.selectphoto, {
    WFSelectMultiplePhotos: true, WFPhotoPickerTypes: ["Images", "Live Photos"],
  }));
  s.endIf(shared);
  const empty = s.if(variable("Selection"), "has_no_value");
  s.action(a.exit);
  s.endIf(empty);

  const total = output(a.count, { Input: variable("Selection"), WFCountType: "Items" });
  set("Located", output(a.number, { WFNumberActionNumber: 0 }));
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
  set("Located", output(a.math, { WFInput: variable("Located"), WFMathOperation: "+", WFMathOperand: 1 }));
  s.otherwise(located);
  set("GPS", line("GPS unavailable"));
  s.endIf(located);

  // Assign the same number to the row, caption and copy, even for repeated filenames.
  const filename = line("photo-", repeatIndex(), ".jpg");
  const row = line(filename, " | ", variable("Taken"), " | ", variable("GPS"), " | ", name);
  append("Rows", row);
  append("Captions", line("#", repeatIndex(), "  ", variable("Taken"), "\n", variable("GPS")));
  const resized = output(a.image_resize, { WFImage: repeatItem(), WFImageResizeKey: "Size", WFImageResizeWidth: 1440 });
  const preview = output(a.setitemname, { WFInput: jpeg(resized), WFName: filename });
  append("Previews", preview);
  s.endRepeatEach(photos);

  const zipChoice = "Share ZIP for ChatGPT";
  const imageChoice = "Share labeled photos";
  const menu = s.chooseFromMenu(text(
    "GPS available for ", variable("Located"), " of ", total, ". Copies include locations and times when available.",
  ), [zipChoice, imageChoice]);

  s.menuItem(menu, zipChoice);
  const rows = output(a.text_combine, { text: variable("Rows"), WFTextSeparator: "New Lines" });
  const manifest = line(
    "Beli Photo Match | ", total, " photos\nPreview | Date taken (device time zone) | GPS | Source name\n", rows,
  );
  const file = output(a.setitemname, { WFInput: manifest, WFName: "manifest.txt" });
  append("Previews", file);
  // Include the published instructions so a first-time user only needs the Shortcut.
  const skill = readFileSync(new URL("../match-restaurant-photos/SKILL.md", import.meta.url), "utf8");
  append("Previews", output(a.setitemname, { WFInput: line(skill), WFName: "SKILL.md" }));
  const stamp = output(a.format_date, {
    WFDate: currentDate(), WFDateFormatStyle: "Custom", WFDateFormat: "yyyyMMdd-HHmmss",
  });
  const zip = output(a.makezip, { WFInput: variable("Previews"), WFZIPName: text("Beli-", stamp) });
  s.action(a.share, { WFInput: zip });

  // The image-only path keeps each caption attached even if a chat reorders uploads.
  s.menuItem(menu, imageChoice);
  // Scale one opaque white pixel to give the label its own space below the food.
  const pixel = output(a.base64encode, {
    WFEncodeMode: "Decode", WFInput: line("R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="),
  });
  const footer = output(a.image_resize, {
    WFImage: pixel, WFImageResizeKey: "Size", WFImageResizeWidth: 1440, WFImageResizeHeight: 180,
  });
  const previews = s.repeatEach(variable("Previews"));
  const caption = output(a.getitemfromlist, {
    WFInput: variable("Captions"), WFItemSpecifier: "Item At Index", WFItemIndex: repeatIndex(),
  });
  const labeled = output(a.overlaytext, {
    WFImage: footer, WFText: caption, WFTextPosition: "Center",
    WFSizingMethod: "Absolute", WFFontSize: 56, WFTextBoxWidth: 1400,
  });
  set("Photo and caption", repeatItem());
  append("Photo and caption", labeled);
  jpeg(output(a.image_combine, { WFInput: variable("Photo and caption"), WFImageCombineMode: "Vertically" }));
  const copies = ref(s.endRepeatEach(previews));
  s.action(a.previewdocument, { WFInput: copies });
  s.action(a.share, { WFInput: copies });
  s.endMenu(menu);
  return s;
}

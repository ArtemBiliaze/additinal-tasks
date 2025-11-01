// Smile counter
// Rules for a smiling face:
// Every smile face must contain a valid pair of eyes. Valid eyes -
//";";
// Every smile face must contain a valid smiling mouth - ")" or "D"
// Smile face can contain a nose between eyes and mouth. Valid nose
//"~";
// Nose is optional
// Examples of valid smiley faces :), :D, ;~D :-)
// Examples of invalid smiley faces ;( :> ;} :]
// You need to count smiles

const correctFaces = [
  ":)",
  ";)",
  ":-)",
  ";-)",
  ":D",
  ";D",
  ":-D",
  ";-D",
  ":~D",
  ";~D",
  ";~)",
  ":~)",
];

const invalidSmile = [";(", ":>", ";}", ":]"];

const smileCounter = (arr) => {
  const smileRegex = /^(:|;)(-|~)?[)D]$/;
  return arr.filter((item) => smileRegex.test(item)).length;
};

console.log(smileCounter(correctFaces));
console.log(smileCounter(invalidSmile));

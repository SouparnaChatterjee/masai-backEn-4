const path = require('path');

function getFileInfo(filePath) {
  if (!filePath) throw new Error("File path is required");
  return {
    fileName: path.basename(filePath),
    extension: path.extname(filePath),
    directory: path.dirname(filePath)
  };
}

module.exports = getFileInfo;

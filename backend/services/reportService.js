const ExcelJS = require('exceljs');
const path = require('path');

const generateExcelReport = async (data, fileName) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Report');

  if (data.length > 0) {
    const columns = Object.keys(data[0]).map(key => ({
      header: key.toUpperCase(),
      key: key,
      width: 20
    }));
    worksheet.columns = columns;

    worksheet.addRows(data);
  }

  const filePath = path.join(__dirname, '../exports', `${fileName}.xlsx`);
  
  await workbook.xlsx.writeFile(filePath);
  return filePath;
};

module.exports = { generateExcelReport }; 
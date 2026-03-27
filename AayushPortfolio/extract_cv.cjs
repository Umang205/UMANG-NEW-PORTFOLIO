const fs = require('fs');
const pdf = require('pdf-parse');

const dataBuffer = fs.readFileSync('src/assets/CV_202603201641381542_12305833 (1).pdf');

pdf(dataBuffer).then(function (data) {
    fs.writeFileSync('cv_text_utf8.txt', data.text, 'utf8');
    console.log("Extraction complete.");
}).catch(function (error) {
    console.error("PDF Parsing Error: ", error);
});

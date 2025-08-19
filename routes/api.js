const express = require("express");
const path = require('path')
const fs = require('fs')
const router = express.Router();
const Uxio = require('uxio')

router.post("/", async (req, res) => {
  // Read metadata from headers
  const originalFilename = decodeURIComponent(req.headers['x-original-filename'] || `upload-${Date.now()}`);
  const contentType = req.headers['content-type'];
  
  console.log(`Receiving file: ${originalFilename} (${contentType})`);

  // Define where to save the file
  const uploadsDir = path.join(__dirname, 'uploads');
  if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);
  const destinationPath = path.join(uploadsDir, originalFilename);

  // Create a writable stream to save the file
  const writeStream = fs.createWriteStream(destinationPath);

  // Pipe the incoming request's body (which is the file stream) to the file on disk
  req.pipe(writeStream);

  // Handle successful upload
  writeStream.on('finish', () => {
    console.log(`Successfully saved ${originalFilename}`);
    res.status(200).json({ 
      message: 'File uploaded successfully', 
      filename: originalFilename,
      path: destinationPath // The path on the receiving server
    });
  });

  // Handle errors
  writeStream.on('error', (err) => {
    console.error('Failed to save file', err);
    res.status(500).send('Error saving the file.');
  });

  req.on('error', (err) => {
     console.error('Request stream error', err);
     res.status(500).send('Error in request stream.');
  })
});

module.exports = router;

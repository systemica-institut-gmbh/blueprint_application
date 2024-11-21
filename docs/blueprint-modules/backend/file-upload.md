# FILE UPLOAD

We are uploading files to Bunny in either encrypted or unencrypted form, depending on the specified argument. Before uploading, we preprocessing the file. After preprocessing, if encryption is required, we encrypt the file before uploading it to **Bunny**.

`file -> preProcessing -> (encrypting) -> uploadFileToBunny`

## Processors (backend/api/processors/file)

### uploadFileProcessor

This is the root level processor. This processor will take four arguments:

- filePath - _The local path of the file to upload._
- fileName - _The name of the file_
- personal - _Determines whether the file should be uploaded in an encrypted form (true) or in its original form (false)_
- options - _Parameters to pre-process the file_

This function is designed to handle file uploads to BunnyCDN with flexibility for preprocessing using `fileApiProcessor` and optional encryption using `encryptFileProcessor`. It verifies the file exists, pre-processes it as needed, optionally encrypts it, uploads it to BunnyCDN, and finally cleans up any temporary files.

### fileApiProcessor

The fileApiProcessor takes three arguments:

- pathName - _The local path of the file to upload._
- fileName - _The name of the file_
- options - _Parameters to pre-process the file_

The options parameter includes configuration settings for preprocessing the image. This processor compiles all options into a formData object, then calls the API at `https://webhook.rrfo.de` to retrieve the processed image as a stream.

### encryptFileProcessor

This processor takes one argument:

- filePath - _The local path of the file to upload._

This function reads the contents of the specified file, converts the data to **Base64** format, encrypts it using vault encryptionDataProcessor, and then saves the encrypted data to a new file with an `.enc` extension.

### downloadFileProcessor

This processor downloads a file from a given URL and saves it locally. It takes two arguments:

- fileUrl - _The URL of the file to download_
- targetDir - _Director where we store our temporary files_

### deleteFileProcessor

This processor would take the name of the file `fileName` and simply delete that file from bunny storage.

## Working Flow

- When uploading a file, the `uploadFileProcessor` function is used to upload it to BunnyCDN. If we pass `personal=true`, the file will be stored in encrypted format. The uploadFileProcessor function then returns the uploaded file’s `URL`, which can be stored as a reference in the database.

- To retrieve a file, we first download it using the `downloadFileProcessor`. We then check if the file is encrypted. If it is, we decrypt it using the `decryptFileProcessor`.

- We also have a `deleteFileProcessor` function that deletes files from BunnyCDN. This is useful when updating a file: the old file can be deleted using deleteFileProcessor, and the new file can then be uploaded using `uploadFileProcessor`.

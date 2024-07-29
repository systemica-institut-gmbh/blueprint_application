const fileToBase64 = (picture: File | undefined): Promise<string | null> => {
  return new Promise((resolve) => {
    if (!picture) {
      resolve(null);
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result as string;
        const fileName = picture.name;
        const dataString = `${fileName}:${base64String}`; // Combine filename and base64 string
        resolve(dataString);
      };
      reader.readAsDataURL(picture);
    }
  });
};

export default fileToBase64;

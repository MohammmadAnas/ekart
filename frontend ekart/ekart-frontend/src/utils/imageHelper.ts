/**


 

 * Dynamically requires a product image from src/assets/.


 

 * Falls back to empty string if the image doesn't exist.


 

 */


 

export const getProductImage = (imageId: string): string => {


 

  try {


 

    // eslint-disable-next-line @typescript-eslint/no-var-requires


 

    return require(`../assets/${imageId}.jpg`);


 

  } catch {


 

    return '';


 

  }


 

};


 

export const getAssetImage = (filename: string): string => {


 

  try {


 

    // eslint-disable-next-line @typescript-eslint/no-var-requires


 

    return require(`../assets/${filename}`);


 

  } catch {


 

    return '';


 

  }


 

};



 
const DB_NAME = 'dtf-den-preview';
function database() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('preview');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
export async function loadCart() {
  const db = await database();
  try {
    return await new Promise((resolve, reject) => {
      const request = db.transaction('preview').objectStore('preview').get('cart');
      request.onsuccess = () => resolve(Array.isArray(request.result) ? request.result : []);
      request.onerror = () => reject(request.error);
    });
  } finally { db.close(); }
}
export async function saveCart(cart) {
  const db = await database();
  try {
    await new Promise((resolve, reject) => {
      const tx = db.transaction('preview', 'readwrite');
      tx.objectStore('preview').put(cart, 'cart');
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally { db.close(); }
}

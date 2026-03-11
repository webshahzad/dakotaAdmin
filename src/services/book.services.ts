import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "../fireBaseConfig/fireBaseConfig";

function BookDataService() {
  const bookCollectionRef = collection(db, "books");

  const addBooks = (newBook: any) => {
    return addDoc(bookCollectionRef, newBook);
  };

  const updateBook = (id: any, updatedBook: any) => {
    const bookDoc = doc(db, "books", id);
    return updateDoc(bookDoc, updatedBook);
  };

  const deleteBook = (id: any) => {
    const bookDoc = doc(db, "books", id);
    return deleteDoc(bookDoc);
  };

  const getAllBooks = () => {
    return getDocs(bookCollectionRef);
  };

  const getBook = (id: any) => {
    const bookDoc = doc(db, "books", id);
    return getDoc(bookDoc);
  };

  return {
    addBooks,
    updateBook,
    deleteBook,
    getAllBooks,
    getBook,
  };
}

export default BookDataService;

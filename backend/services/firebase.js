/**
 * Firebase Admin Service
 * Centralized database operations with environment-based configuration
 */
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { config } from '../config/index.js';

let db = null;

/**
 * Initialize Firebase Admin SDK using environment variables
 */
export const initializeFirebase = () => {
  try {
    if (getApps().length === 0) {
      const { serviceAccount, projectId } = config.firebase;

      // Validate required credentials
      if (!serviceAccount.private_key || !serviceAccount.client_email || !projectId) {
        throw new Error('Missing Firebase credentials in environment variables');
      }

      initializeApp({
        credential: cert(serviceAccount),
        projectId,
      });

      console.log('🔥 Firebase Admin SDK initialized successfully');
    }

    db = getFirestore();
    return db;
  } catch (error) {
    console.error('❌ Firebase initialization error:', error.message);
    throw error;
  }
};

/**
 * Get Firestore instance (lazy initialization)
 */
export const getFirestoreDb = () => {
  if (!db) {
    return initializeFirebase();
  }
  return db;
};

/**
 * Fetch all documents from a collection
 * @param {string} collectionName - Name of the Firestore collection
 * @returns {Promise<Array>} Array of documents with their IDs
 */
export const fetchCollection = async (collectionName) => {
  try {
    const snapshot = await getFirestoreDb().collection(collectionName).get();
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error(`❌ Error fetching ${collectionName}:`, error.message);
    return [];
  }
};

/**
 * Fetch a single document by ID
 * @param {string} collectionName - Name of the collection
 * @param {string} docId - Document ID
 * @returns {Promise<Object|null>} Document data or null
 */
export const fetchDocument = async (collectionName, docId) => {
  try {
    const doc = await getFirestoreDb().collection(collectionName).doc(docId).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() };
  } catch (error) {
    console.error(`❌ Error fetching document ${docId}:`, error.message);
    return null;
  }
};

/**
 * Fetch all data needed for chatbot context
 * @returns {Promise<Object>} Object containing all collections data
 */
export const fetchAllChatbotData = async () => {
  const { collections } = config;

  const [events, fundraising, internships, notifications, users, mentorships] =
    await Promise.all([
      fetchCollection(collections.events),
      fetchCollection(collections.fundraising),
      fetchCollection(collections.internships),
      fetchCollection(collections.notifications),
      fetchCollection(collections.users),
      fetchCollection(collections.mentorship),
    ]);

  return {
    events,
    fundraising,
    internships,
    notifications,
    users,
    mentorships,
  };
};

export default {
  initializeFirebase,
  getFirestoreDb,
  fetchCollection,
  fetchDocument,
  fetchAllChatbotData,
};

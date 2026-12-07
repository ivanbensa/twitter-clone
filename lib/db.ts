// lib/db.ts

import mongoose from "mongoose";
import assert from "node:assert";

type MongooseCache = {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
};

// Tell TypeScript that we store a cache on the global object

//  Declaring the global cache
declare global {
    // eslint-disable-next-line no-var
    var mongoose: MongooseCache | undefined;
}

// Caching for local development

//  Initializing the connection cache
const cached: MongooseCache = global.mongoose ?? {
    conn: null,
    promise: null,
};
global.mongoose = cached;

export async function makeSureDbIsReady() {

    //  Reusing an existing connection
    if (cached.conn) {
        return cached.conn;
    }

    //  Reading and validating the environment variable
    const MONGODB_URI = process.env.MONGODB_URI;
    assert(
        MONGODB_URI,
        "Please define the MONGODB_URI environment variable inside .env.local"
    );

    //  Establishing a database connection
    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGODB_URI, { bufferCommands: false });
    }

    try {
        // Wait until the connection is really established
        cached.conn = await cached.promise;
    } catch (error) {
        // If connecting failed, forget the failed promise so the next call can try again
        cached.promise = null;
        throw error;
    }

    return cached.conn;
}
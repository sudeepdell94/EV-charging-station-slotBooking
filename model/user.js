// models/user.js
import mongoose, { model } from 'mongoose';

const { Schema } = mongoose;

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        unique: true,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
});

// ❌ Removed password hashing hook
const UserModel = model('User', userSchema);
export default UserModel;

import mongoose, { Schema, Document } from "mongoose";

export interface IAssignment extends Document {
    title: string;
    description: string;
    dueDate: Date;
    createdDate: Date;
    isOpen: boolean; 
}

const assignmentSchema: Schema<IAssignment> = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    dueDate: { type: Date, required: true },
    createdDate: { type: Date, default: Date.now }
}, {
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

assignmentSchema.virtual('isOpen').get(function(this: IAssignment) {
    return this.dueDate > new Date();
});

export const Assignment = mongoose.model<IAssignment>('Assignment', assignmentSchema);
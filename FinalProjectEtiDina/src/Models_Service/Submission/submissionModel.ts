import mongoose, { Schema, Document, Types } from "mongoose";

export interface ISubmission extends Document {
    assignmentId: Types.ObjectId; 
    studentId: Types.ObjectId;    
    githubLink: string;
    partner?: string;
    grade?: number;
    feedback?: string;
    createdDate: Date;
    isGraded: boolean;
}

const submissionSchema: Schema<ISubmission> = new Schema({
    assignmentId: { type: Schema.Types.ObjectId, ref: 'Assignment', required: true },
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true }, 
    githubLink: { type: String, required: true }, 
    partner: { type: String },
    grade: { type: Number, min: 0, max: 100 },
    feedback: { type: String },
    createdDate: { type: Date, default: Date.now }
}, {
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

submissionSchema.virtual('isGraded').get(function(this: ISubmission) {
    return this.grade != null; 
});

export const Submission = mongoose.model<ISubmission>('Submission', submissionSchema);
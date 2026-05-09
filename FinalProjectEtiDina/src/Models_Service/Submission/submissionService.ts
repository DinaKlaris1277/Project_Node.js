import { Submission, ISubmission } from '../../Models_Service/Submission/submissionModel';
import { logger } from '../../Utils/Logger';

export class SubmissionService {
    async submitAssignment(submissionData: Partial<ISubmission>): Promise<ISubmission> {
        const newSubmission = new Submission(submissionData);
        const saved = await newSubmission.save();
        logger.info(`הגשה חדשה נוספה למטלה: ${saved.assignmentId}`); 
        return saved;
    }

    async getAllSubmissions(): Promise<ISubmission[]> {
        return await Submission.find()
            .populate('studentId')
            .populate('assignmentId');
    }

    async getMySubmissions(studentId: string): Promise<any> {
        const mySubmissions = await Submission.find({
            $or: [{ studentId }, { partner: studentId }] 
        }).populate('assignmentId');

        const classStats = await Submission.aggregate([
            { $match: { grade: { $ne: null } } },
            { $group: { _id: null, avg: { $avg: "$grade" } } }
        ]);

        return {
            submissions: mySubmissions,
            averageClassGrade: classStats.length > 0 ? classStats[0].avg : 0
        };
    }

    async updateGrade(studentObjectId: string, assignmentId: string, grade: number, feedback: string): Promise<ISubmission | null> {
        return await Submission.findOneAndUpdate(
            { studentId: studentObjectId, assignmentId },
            { grade, feedback },
            { new: true }
        );
    }

    async getAveragesPerAssignment(): Promise<any[]> {
        return await Submission.aggregate([
            { $group: { _id: "$assignmentId", averageGrade: { $avg: "$grade" } } },
            {
                $lookup: {
                    from: "assignments",
                    localField: "_id",
                    foreignField: "_id",
                    as: "details"
                }
            }
        ]);
    }
}
import { Assignment, IAssignment } from '../../Models_Service/Assignment/assignmentModel';
import { logger } from '../../Utils/Logger';

export class AssignmentService {
    async createAssignment(assignmentData: Partial<IAssignment>): Promise<IAssignment> {
        const newAssignment = new Assignment(assignmentData);
        const saved = await newAssignment.save();
        logger.info(`New assignment created: ${saved.title}`); 
        return saved;
    }

    async getAllAssignments(): Promise<IAssignment[]> {
        return await Assignment.find();
    }

    async getOpenAssignments(): Promise<IAssignment[]> {
        const all = await Assignment.find();
        return all.filter(a => a.isOpen);
    }
}
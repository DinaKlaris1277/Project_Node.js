import { Router, Request, Response, NextFunction } from 'express';
import { AssignmentService } from '../../Models_Service/Assignment/assignmentService';
import { SubmissionService } from '../../Models_Service/Submission/submissionService';
import { authenticateUser } from '../../Middlewares/authenticationMid';
import { logger } from '../../Utils/Logger';

const router = Router();
const assignmentService = new AssignmentService();
const submissionService = new SubmissionService();

router.use(authenticateUser);

router.get('/assignments', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const assignments = await assignmentService.getOpenAssignments();
        res.json(assignments);
    } catch (err) {
        next(err);
    }
});

router.post('/submissions', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { assignmentId, githubLink, partner } = req.body;
        const studentId = (req as any).user._id;

        const result = await submissionService.submitAssignment({
            assignmentId,
            studentId,
            githubLink,
            partner
        });
        res.status(201).json({ message: "הוגש בהצלחה", result });
    } catch (err) {
        next(err);
    }
});

router.get('/submissions/me', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const studentId = (req as any).user._id;
        const data = await submissionService.getMySubmissions(studentId);
        logger.info('Student viewed their grades');
        res.json(data);
    } catch (err) {
        next(err);
    }
});

export default router;
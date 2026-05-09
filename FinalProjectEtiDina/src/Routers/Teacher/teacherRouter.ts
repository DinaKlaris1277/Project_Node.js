import { Router, Request, Response, NextFunction } from 'express';
import { AssignmentService } from '../../Models_Service/Assignment/assignmentService';
import { SubmissionService } from '../../Models_Service/Submission/submissionService';
import { UserService } from '../../Models_Service/User/userService';
import { authenticateUser } from '../../Middlewares/authenticationMid'; 
import { authorizeTeacher } from '../../Middlewares/authorizationMid';
import { logger } from '../../Utils/Logger';

const router = Router();
const assignmentService = new AssignmentService();
const submissionService = new SubmissionService();
const userService = new UserService();

router.use(authenticateUser);
router.use(authorizeTeacher);

router.post('/assignments', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const savedAssignment = await assignmentService.createAssignment(req.body);
        res.status(201).json(savedAssignment);
    } catch (err) {
        next(err);
    }
});

router.get('/submissions', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const submissions = await submissionService.getAllSubmissions();
        logger.info('Teacher viewed all submissions');
        res.json(submissions);
    } catch (err) {
        next(err);
    }
});

router.put('/submissions/:studentId/:assignmentId', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { studentId, assignmentId } = req.params;
        const { grade, feedback } = req.body;
        
        const student = await userService.findUserByUserId(studentId);
        
        if (!student) {
            const error: any = new Error("תלמיד לא נמצא");
            error.statusCode = 404;
            return next(error);
        }
        
        const updated = await submissionService.updateGrade(student._id.toString(), assignmentId, grade, feedback);
        
        if (!updated) {
            const error: any = new Error("הגשה לא נמצאה");
            error.statusCode = 404;
            return next(error);
        }
        res.json({ message: "עודכן בהצלחה", updated });
    } catch (err) {
        next(err);
    }
});

router.get('/stats/averages', async (req: Request, res: Response, next: NextFunction) => {
    try {
        const stats = await submissionService.getAveragesPerAssignment();
        logger.info('Teacher viewed grade averages');
        res.json(stats);
    } catch (err) {
        next(err);
    }
});

export default router;
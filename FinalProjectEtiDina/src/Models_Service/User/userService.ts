import { User, IUser } from '../../Models_Service/User/userModel';

export class UserService {
    async findUserByEmail(email: string): Promise<IUser | null> {
        return await User.findOne({ email });
    }

    async findUserByUserId(userId: string): Promise<IUser | null> {
        return await User.findOne({ userId });
    }

    async checkIfUserExists(email: string, userId: string): Promise<boolean> {
        const user = await User.findOne({ $or: [{ email }, { userId }] });
        return !!user;
    }

    async createUser(userData: Partial<IUser>): Promise<IUser> {
        const newUser = new User(userData);
        return await newUser.save();
    }
}
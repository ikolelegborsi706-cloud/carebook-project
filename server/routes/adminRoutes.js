import { Router } from 'express';
import { protect, authorize } from '../middleware/authenticate.js';
import { adminStats, approveDoctor, listAllDoctors, listUsers, rejectDoctor, setUserActive } from '../controllers/adminController.js';

const router = Router();

// Every route below needs a logged-in admin.
router.use(protect, authorize('admin'));

// admin routes
// route to get/list all the doctors, including their approval status
router.get('/doctors', listAllDoctors);

// route for admin to approve a doctor
router.patch('/doctors/:id/approve', approveDoctor);

// route for admin to reject a doctor
router.patch('/doctors/:id/reject',rejectDoctor)

// route for the admin to get all the statistics
router.get('/stats', adminStats);

//route for th admin to get and list all the statistics
router.get('/users', listUsers);

// route for admin to enable or disable a user account by updating the active status
router.patch('/users/:id/active', setUserActive);

export default router;
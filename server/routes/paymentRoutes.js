import { Router } from 'express';
import { protect, authorize } from '../middleware/authenticate.js';
import { initializePayment } from '../controllers/paymentController.js';
import { verifyPayment } from '../controllers/paymentController.js';
import { myPayments } from '../controllers/paymentController.js';
import { myEarnings } from '../controllers/paymentController.js';
import { revenueReport } from '../controllers/paymentController.js';
import { allPayments } from '../controllers/paymentController.js';
import { refundPayment } from '../controllers/paymentController.js';

const router = Router();

router.use(protect);

// patients initialize paystack payment for a pending appointment.
router.post("/initialize", authorize("patient"), initializePayment);

// patients verify a payment reference after returning from paystack
router.get("/verify/:reference", authorize("patient"), verifyPayment);

// patients view their own completed payment history
router.get("/mine", authorize("patient"), myPayments);

//Doctors view earnings for their own accepted paid appointments
router.get("/earnings", authorize("doctor"), myEarnings);

// Admins view revenue grouped by period, doctor and specialty
router.get("/report", authorize("admin"), revenueReport);

// Admin view recent completed payment transcations
router.get("/", authorize("admin"), allPayments);

//admins initiate a refund for an eligible payment
router.post("/:id/refund", authorize("admin"), refundPayment);

export default router;
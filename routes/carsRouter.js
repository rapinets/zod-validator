import { Router } from "express";
import CarsController from "../controllers/carsController.js";
import uploadMiddleware from "../middleware/uploadMiddleware.js";
import { validationMiddleware } from "../middleware/validationMiddleware.js"
import { ValidationSchema } from "../validation/validationSchema.js";

const router = Router()

router.get('/', CarsController.getAll)
router.get('/create', CarsController.getForm)
router.get('/update/:id', CarsController.getForm)

router.get('/:id', CarsController.getById)

router.post('/create', uploadMiddleware.single('photo'), validationMiddleware(ValidationSchema), CarsController.create)
router.post('/update/:id', uploadMiddleware.single('photo'), validationMiddleware(ValidationSchema), CarsController.update)

router.delete('/', CarsController.deleteById)

export default router
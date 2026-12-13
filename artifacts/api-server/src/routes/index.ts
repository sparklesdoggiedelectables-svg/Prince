import { Router, type IRouter } from "express";
import healthRouter from "./health";
import princeLegacyDecorRouter from "./princeLegacyDecor";

const router: IRouter = Router();

router.use(healthRouter);
router.use(princeLegacyDecorRouter);

export default router;

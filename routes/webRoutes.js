const express = require('express');
const asyncHandler = require('../middlewares/asyncHandler');
const { requireLogin, loadResource, authorize } = require('../middlewares/auth');
const authController = require('../controllers/authController');
const dashboardController = require('../controllers/dashboardController');
const crudController = require('../controllers/crudController');

const router = express.Router();


router.get('/login', authController.showLogin);
router.post('/login', asyncHandler(authController.login));
router.get('/register', authController.showRegister);
router.post('/register', asyncHandler(authController.register));
router.post('/logout', authController.logout);

router.get('/', requireLogin, asyncHandler(dashboardController.showDashboard));

const crudRouter = express.Router({ mergeParams: true });
crudRouter.get('/', authorize('read'), asyncHandler(crudController.list));
crudRouter.get('/new', authorize('create'), asyncHandler(crudController.showCreateForm));
crudRouter.post('/', authorize('create'), asyncHandler(crudController.create));
crudRouter.get('/:id/edit', authorize('update'), asyncHandler(crudController.showEditForm));
crudRouter.post('/:id/update', authorize('update'), asyncHandler(crudController.update));
crudRouter.post('/:id/delete', authorize('delete'), asyncHandler(crudController.remove));

router.use('/:resourceName', requireLogin, loadResource, crudRouter);

module.exports = router;

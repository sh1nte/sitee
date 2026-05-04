const Router = require('express');
const router = new Router();

const controller = require('../controllers/bookController');
const auth = require('../middleware/authMiddleware');

router.get('/', controller.getAll);
router.get('/:id', controller.getById);

router.post('/', auth, controller.create);
router.put('/:id', auth, controller.update);
router.delete('/:id', auth, controller.delete);

module.exports = router;

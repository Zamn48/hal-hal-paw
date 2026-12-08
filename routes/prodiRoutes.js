// const express = require('express');
// const router = express.Router();
// const c = require('../controllers/prodiController');
// const cekApiKey = require('../middlewares/cekApiKey');

// router.get('/', c.getAll);
// router.post('/', cekApiKey, c.create);

// module.exports = router;

// const express = require('express');
// const router = express.Router();
// const c = require('../controllers/prodiController');
// const verifyToken = require('../middlewares/verifyToken');

// router.get('/', c.getAll);
// router.get('/:id', c.getById);
// router.post('/', verifyToken, c.create);
// router.put('/:id', verifyToken, c.update);
// router.delete('/:id', verifyToken, c.remove);

// module.exports = router;

const express = require('express');
const router = express.Router();
const c = require('../controllers/prodiController');
const verifyToken = require('../middlewares/verifyToken');
const hanyaRole = require('../middlewares/hanyaRole');

router.get('/', c.getAll);
router.post('/', verifyToken, hanyaRole('admin'), c.create);

module.exports = router;
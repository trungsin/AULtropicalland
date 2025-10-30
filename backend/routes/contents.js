const router = require('express').Router();
let Content = require('../models/content.model');

router.route('/').get((req, res) => {
  Content.find()
    .then(contents => res.json(contents))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/add').post((req, res) => {
  const newContent = new Content(req.body);

  newContent.save()
    .then(() => res.json('Content added!'))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/:key').get((req, res) => {
  Content.findOne({ key: req.params.key })
    .then(content => res.json(content))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/update/:key').post((req, res) => {
  Content.findOne({ key: req.params.key })
    .then(content => {
      content.value = req.body.value;

      content.save()
        .then(() => res.json('Content updated!'))
        .catch(err => res.status(400).json('Error: ' + err));
    })
    .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;

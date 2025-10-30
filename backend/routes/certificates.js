const router = require('express').Router();
let Certificate = require('../models/certificate.model');

router.route('/').get((req, res) => {
  Certificate.find()
    .then(certificates => res.json(certificates))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/add').post((req, res) => {
  const newCertificate = new Certificate(req.body);

  newCertificate.save()
    .then(() => res.json('Certificate added!'))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/:id').get((req, res) => {
  Certificate.findById(req.params.id)
    .then(certificate => res.json(certificate))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/:id').delete((req, res) => {
  Certificate.findByIdAndDelete(req.params.id)
    .then(() => res.json('Certificate deleted.'))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/update/:id').post((req, res) => {
  Certificate.findById(req.params.id)
    .then(certificate => {
      certificate.name = req.body.name;
      certificate.description = req.body.description;
      certificate.imageUrl = req.body.imageUrl;

      certificate.save()
        .then(() => res.json('Certificate updated!'))
        .catch(err => res.status(400).json('Error: ' + err));
    })
    .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;

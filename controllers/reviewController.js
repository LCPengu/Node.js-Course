const review = require('./../models/reviewModel');
const catchAsync = require('./../utils/catchAsync');
const AppError = require('./../utils/appError');
const factory = require('./handlerFactory');

//new
exports.getAllReviews = factory.getAll(review);

//orignal
/* exports.getAllReviews = catchAsync(async (req, res, next) => {
  let filter = {};
  if (req.params.tourId) filter = { tour: req.params.tourId };
  const reviews = await review.find(filter);
  res.status(200).json({
    status: 'success',
    results: reviews.length,
    data: {
      reviews,
    },
  });
}); */

//new
exports.getReview = factory.getOne(review);

//orginal
/* exports.getReview = catchAsync(async (req, res, next) => {
  const reviews = await review.findById(req.param.id);
  res.status(200).json({
    status: 'success',
    data: {
      reviews,
    },
  });
}); */

exports.setTourUserIds = (req, res, next) => {
  if (!req.body.tour) req.body.tour = req.params.tourId;
  if (!req.body.user) req.body.user = req.user.id;
  next();
};

exports.createReview = factory.createOne(review);
/* exports.createReview = catchAsync(async (req, res, next) => {
  //allow nested routes
  if (!req.body.tour) req.body.tour = req.params.tourId;
  if (!req.body.user) req.body.user = req.user.id;
  const newReview = await review.create(req.body);
  res.status(201).json({
    status: 'success',
    data: {
      review: newReview,
    },
  });
}); */

exports.deleteReview = factory.deleteOne(review);
exports.updateReview = factory.updateOne(review);

const {body}=require('express-validator')
const validatorMiddleware = require('./validatorMiddleware');
const user =require('../models/userModel');

exports.signupVaildator[
    body('name').notEmpty().withMessage('please inter your name'),
    body('email')
    .isEmail()
    .withMessage('please inter a vaild email')
    .notEmpty()
    .withMessage('please inter your email'),
    body('password')
    .notEmpty()
    .withMessage('please inter your password')
    .isLength({ min : 8})
    .withMessage('Password can not be less than 8 characters'),
    validatorMiddleware
]
exports.loginVaildator[
    body('email')
    .isEmail()
    .withMessage('please inter a vaild email')
    .notEmpty()
    .withMessage('please inter your email'),
    body('password')
    .notEmpty()
    .withMessage('please inter your password'),
    validatorMiddleware
]






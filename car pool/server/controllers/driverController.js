const Driver = require('../models/Driver');
const User = require('../models/User');

exports.getDrivers = async (req, res, next) => {
  try {
    const drivers = await Driver.find().populate({
      path: 'user',
      select: 'name email phone',
    });

    res.status(200).json({
      success: true,
      count: drivers.length,
      data: drivers,
    });
  } catch (err) {
    next(err);
  }
};

exports.getDriver = async (req, res, next) => {
  try {
    const driver = await Driver.findById(req.params.id).populate({
      path: 'user',
      select: 'name email phone',
    });

    if (!driver) {
      return res.status(404).json({
        success: false,
        message: `No driver found with id ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      data: driver,
    });
  } catch (err) {
    next(err);
  }
};

exports.updateDriver = async (req, res, next) => {
  try {
    const driver = await Driver.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate({
      path: 'user',
      select: 'name email phone',
    });

    res.status(200).json({
      success: true,
      data: driver,
    });
  } catch (err) {
    next(err);
  }
};

exports.approveDriver = async (req, res, next) => {
  try {
    const driver = await Driver.findByIdAndUpdate(
      req.params.id,
      { approved: true },
      {
        new: true,
        runValidators: true,
      }
    ).populate({
      path: 'user',
      select: 'name email phone',
    });

    res.status(200).json({
      success: true,
      data: driver,
    });
  } catch (err) {
    next(err);
  }
};
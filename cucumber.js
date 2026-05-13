export default {
  require: [
    'steps/*.js',
    'hooks/*.js'
  ],
  format: ['progress'],
  publishQuiet: true,
  timeout: 50000
};
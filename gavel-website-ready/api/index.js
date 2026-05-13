module.exports = async (req, res) => {
  const { default: app } = await import('../server/src/index.js');
  return app(req, res);
};

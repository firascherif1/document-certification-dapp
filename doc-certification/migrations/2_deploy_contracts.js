const DocumentCertifier = artifacts.require("DocumentCertifier");

module.exports = function (deployer) {
  deployer.deploy(DocumentCertifier);
};
// const Test = artifacts.require("Test");

// module.exports = function (deployer) {
//   deployer.deploy(Test);
// };
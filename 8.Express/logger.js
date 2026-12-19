export const logger = (req, res, next) => {
  const { method, url } = req;
  const time = new Date().toLocaleDateString();
  console.log(method, url, time);
  //   res.send("Hello");
  next(); //must call the next or res.send
};

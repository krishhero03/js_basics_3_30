//

// console.log("start");
// console.log("processing");
// console.log("end");

//* setTimeout
//? setTimeout(callback,time_out,...args)

// console.log("start");

// const timer_id = setTimeout(
//   (a, b) => {
//     console.log("Processing", a, b);
//   },
//   2000,
//   12,
//   123,
// );

// console.log(timer_id);

// clearTimeout(timer_id);

// let i = 0;

// const id = setInterval(() => {
//   console.log("i");
//   if (i == 10) {
//     clearInterval(id);
//   }
//   i++;
// }, 1000);

// console.log("end");

//todo:  hh:mm:ss -> countdown timer

//todo:1:12:09

//todo: callback function

console.log("start");

const getUser = (callBack) => {
  setTimeout(() => {
    console.log("User fetched");
    callBack({
      _id: 2,
      name: "John Doe",
      email: "john@gmail.com",
    });
  }, 3000);
};

const getPosts = (userId, callback) => {
  setTimeout(() => {
    console.log("posts fetched");
    console.log([
      {
        _id: 1,
        userId: userId,
        title: "post 1",
      },
      {
        _id: 2,
        userId: userId,
        title: "post 2",
      },
    ]);
  }, 2000);
};

const getComments = (postId) => {
  setTimeout(() => {
    console.log("posts fetched");
    console.log([
      {
        _id: 1,
        postId: postId,
        title: "comment 1",
      },
      {
        _id: 2,
        postId: postId,
        title: "comment 2",
      },
    ]);
  }, 1000);
};

getUser((error, user) => {
  if (error) {
    console.log("error", error);
    return;
  }
  console.log(user);
  getPosts(user._id, () => {
    console.log(posts);

    getComments(posts[0]._id);
  });
});

console.log("end");

//! callback hell  -> promise
//* pyramid of doom

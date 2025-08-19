class userController {
  async getAllUsers(ctx) {
    try {
      const dummyUsers = [
        {
          id: 1,
          name: "welcome",
          email: "someone@gmail.com",
        },
        {
          id: 2,
          name: "yogesh",
          email: "yogesh@gmail.com",
        },
      ];

      ctx.status = 200;
      ctx.body = {
        success: true,
        data: dummyUsers,
      };
    } catch (error) {
      ctx.status = 401;
      ctx.body = {
        success: false,
        message: "Something went wrong",
        error: error.message,
      };
    }
  }
}

export default new userController();

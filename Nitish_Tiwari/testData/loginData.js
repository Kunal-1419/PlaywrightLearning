const loginData = {
  siteUrl:{

    pageUrl : 'https://qa.mk.marykayintouch.de/s/login',
    pageTitle : 'Home'

  },
  validUser: {
    username: 'H02849',
    password: 'Mk_12345'
  },
  invalidUser: {
    username: 'wrongUser',
    password: 'wrongPass'
  },
  myAccountPage:{

    imageUrl : 'tests/testdata/profile.png'

  }
};

module.exports = loginData;
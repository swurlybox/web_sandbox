const load_landing_page = (req, res, next) => {
    res.render("index");
}

const load_login_page = (req, res, next) => {
    res.render("login");
}

export {
    load_landing_page, load_login_page
};
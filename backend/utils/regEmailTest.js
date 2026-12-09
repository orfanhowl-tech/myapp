const regEmailTest = (email) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email) ? 1 : 0;
};

export default regEmailTest;
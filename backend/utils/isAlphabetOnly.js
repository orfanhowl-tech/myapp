const isAlphabetOnly = (value) => {
    return /^[A-Za-z\s]+$/.test(value) ? 1 : 0;
};

export default isAlphabetOnly;
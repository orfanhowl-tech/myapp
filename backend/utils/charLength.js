const charLength = (value, min, max) => {
    return value.length >= min && value.length <= max ? 1 : 0;
};

export default charLength;
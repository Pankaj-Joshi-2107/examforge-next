// ResultProof.circom
// ZKP that proves a student passed an exam without revealing actual marks
// private: actualMarks + studentSecret
// public:  passingMarks + studentHash
// output:  isPassed boolean

pragma circom 2.1.0;

include "../node_modules/circomlib/circuits/poseidon.circom";

template ResultProof(nBits) {
    signal input actualMarks;
    signal input studentSecret;
    signal input passingMarks;
    signal input studentHash;

    signal output isPassed;

    component pos = Poseidon(2);
    component comp = GreaterEqThan(nBits);

    // Verify identity: Poseidon(actualMarks, studentSecret) == studentHash
    pos.inputs[0] <== actualMarks;
    pos.inputs[1] <== studentSecret;
    pos.out === studentHash;

    // Check marks >= passing threshold
    comp.in[0] <== actualMarks;
    comp.in[1] <== passingMarks;
    isPassed <== comp.out;
}

template GreaterEqThan(nBits) {
    signal input in[2];
    signal output out;

    component lt = LessThan(nBits);
    lt.in[0] <== in[0];
    lt.in[1] <== in[1];
    out <== 1 - lt.out;
}

template LessThan(nBits) {
    signal input in[2];
    signal output out;

    var n = 1 << nBits;
    signal diff;
    diff <== in[0] - in[1] + n;
    out <== diff >> nBits;
}

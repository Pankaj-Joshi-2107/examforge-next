// ExamForge Zero-Knowledge Answer Proof Circuit
// Uses Poseidon hash to prove a candidate knows the correct answers
// without revealing which answers they selected.

pragma circom 2.1.0;

include "../node_modules/circomlib/circuits/poseidon.circom";

template ExamProve(nQuestions, nOptions) {
    signal input candidateAnswers[nQuestions];
    signal input correctIndices[nQuestions];
    signal input salt;

    signal output correctCount;
    signal output commitment;

    component pos = Poseidon(1 + nQuestions);
    component eq[nQuestions];
    component add;

    var count = 0;

    for (var i = 0; i < nQuestions; i++) {
        eq[i] = IsEqual();
        eq[i].in[0] = candidateAnswers[i];
        eq[i].in[1] = correctIndices[i];
        count += eq[i].out;
    }

    correctCount <== count;

    pos.inputs[0] <== salt;
    for (var i = 0; i < nQuestions; i++) {
        pos.inputs[i + 1] <== candidateAnswers[i];
    }
    commitment <== pos.out;
}

template IsEqual() {
    signal input in[2];
    signal output out;

    signal diff;
    signal inv;

    diff <== in[0] - in[1];
    inv <-- diff != 0 ? 1 / diff : 0;

    out <== 1 - diff * inv;
}

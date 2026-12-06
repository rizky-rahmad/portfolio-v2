import test from "node:test";
import assert from "node:assert/strict";
import {
  buildVoiceInstruction,
  VOICE_LANGUAGE_CODE,
  VOICE_VAD_CONFIG,
} from "../content/demos/voice-knowledge.ts";

test("voice instructions include general KB and exclude This Is Bali", () => {
  for (const lang of ["en", "id"] as const) {
    const prompt = buildVoiceInstruction(lang);
    assert.match(prompt, /Channelflow Demo Concierge/i);
    assert.match(prompt, /Standard Consultation/i);
    assert.match(prompt, /Operating hours/i);
    assert.doesNotMatch(prompt, /This Is Bali/i);
    assert.doesNotMatch(prompt, /restaurant/i);
  }
});

test("voice language codes and VAD config are set for low latency", () => {
  assert.equal(VOICE_LANGUAGE_CODE.en, "en-US");
  assert.equal(VOICE_LANGUAGE_CODE.id, "id-ID");
  assert.equal("startOfSpeechSensitivity" in VOICE_VAD_CONFIG, false);
  assert.equal(VOICE_VAD_CONFIG.silenceDurationMs, 500);
  assert.equal(VOICE_VAD_CONFIG.endOfSpeechSensitivity, "END_SENSITIVITY_HIGH");
});

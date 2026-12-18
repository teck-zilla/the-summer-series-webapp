(function (global) {
    'use strict';

    const ns = (global.SummerSeries = global.SummerSeries || {});

    let ctx = null;
    let sourceNode = null;
    let gainNode = null;
    let noiseBuffer = null;

    function buildVinylBuffer(audioCtx) {
        const sampleRate = audioCtx.sampleRate;
        const length = sampleRate * 3;
        const buffer = audioCtx.createBuffer(1, length, sampleRate);
        const data = buffer.getChannelData(0);

        let lastOut = 0;
        for (let i = 0; i < length; i++) {
            const white = Math.random() * 2 - 1;
            // Warm brown-noise hiss floor
            lastOut = (lastOut + 0.03 * white) / 1.03;
            let sample = lastOut * 0.45;

            // Sparse soft vinyl dust ticks
            if (Math.random() < 0.00045) {
                sample += (Math.random() * 2 - 1) * 0.55;
            }
            data[i] = sample;
        }
        return buffer;
    }

    ns.vinylAudio = {
        isSupported() {
            return Boolean(global.AudioContext || global.webkitAudioContext);
        },
        start() {
            const AudioCtx = global.AudioContext || global.webkitAudioContext;
            if (!AudioCtx) return false;

            if (!ctx) {
                ctx = new AudioCtx();
            }
            if (ctx.state === 'suspended') {
                ctx.resume();
            }
            if (!noiseBuffer) {
                noiseBuffer = buildVinylBuffer(ctx);
            }
            if (sourceNode) return true;

            const src = ctx.createBufferSource();
            src.buffer = noiseBuffer;
            src.loop = true;

            const highpass = ctx.createBiquadFilter();
            highpass.type = 'highpass';
            highpass.frequency.value = 180;

            const lowpass = ctx.createBiquadFilter();
            lowpass.type = 'lowpass';
            lowpass.frequency.value = 2100;

            gainNode = ctx.createGain();
            gainNode.gain.setValueAtTime(0.0001, ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.07, ctx.currentTime + 0.25);

            src.connect(highpass);
            highpass.connect(lowpass);
            lowpass.connect(gainNode);
            gainNode.connect(ctx.destination);
            src.start(0);

            sourceNode = src;
            return true;
        },
        stop() {
            if (!sourceNode || !ctx) return;
            try {
                if (gainNode) {
                    gainNode.gain.setValueAtTime(Math.max(gainNode.gain.value, 0.0001), ctx.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
                }
                const oldSource = sourceNode;
                sourceNode = null;
                global.setTimeout(() => {
                    try {
                        oldSource.stop();
                        oldSource.disconnect();
                    } catch (err) {
                        // Ignore if already stopped
                    }
                }, 140);
            } catch (err) {
                sourceNode = null;
            }
        }
    };
})(window);

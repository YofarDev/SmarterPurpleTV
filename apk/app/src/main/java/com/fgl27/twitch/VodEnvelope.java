package com.fgl27.twitch;

import android.content.Context;
import android.os.SystemClock;
import androidx.media3.common.C;
import androidx.media3.common.Format;
import androidx.media3.exoplayer.DefaultRenderersFactory;
import androidx.media3.exoplayer.audio.AudioSink;
import androidx.media3.exoplayer.audio.ForwardingAudioSink;
import java.nio.ByteBuffer;
import java.util.Arrays;

final class VodEnvelope {
    private final double[] energy = new double[450];
    private final int[] counts = new int[450];
    private volatile long start;

    synchronized void begin(long time) {
        Arrays.fill(energy, 0);
        Arrays.fill(counts, 0);
        start = time;
    }

    synchronized double[] finish() {
        start = 0;
        double[] result = new double[energy.length];
        for (int i = 0; i < energy.length; i++) result[i] = counts[i] == 0 ? -1 : Math.sqrt(energy[i] / counts[i]);
        return result;
    }

    private synchronized void sample(ByteBuffer data, int first, int end, Format format, long timeUs) {
        if (start == 0 || format.pcmEncoding != C.ENCODING_PCM_16BIT || format.sampleRate <= 0 || format.channelCount <= 0) return;
        int stride = format.channelCount * 2;
        long relative = timeUs - start * 1000;
        for (int p = first; p + 1 < end; p += stride * 8) {
            long time = relative + (p - first) / stride * 1000000L / format.sampleRate;
            if (time < 0 || time >= energy.length * 20000L) continue;
            int bin = (int) (time / 20000);
            double value = data.getShort(p);
            energy[bin] += value * value;
            counts[bin]++;
        }
    }

    DefaultRenderersFactory factory(Context context) {
        return new DefaultRenderersFactory(context) {
            @Override
            protected AudioSink buildAudioSink(Context ctx, boolean floats, boolean params) {
                return new ForwardingAudioSink(super.buildAudioSink(ctx, floats, params)) {
                    private Format format;

                    @Override
                    public void configure(Format input, int size, int[] channels) throws ConfigurationException {
                        super.configure(input, size, channels);
                        format = input;
                    }

                    @Override
                    public boolean handleBuffer(ByteBuffer data, long pts, int units) throws InitializationException, WriteException {
                        if (start == 0 || format == null) return super.handleBuffer(data, pts, units);
                        int first = data.position();
                        long clock = getCurrentPositionUs(false);
                        long now = SystemClock.elapsedRealtime();
                        boolean done = super.handleBuffer(data, pts, units);
                        if (clock != CURRENT_POSITION_NOT_SET && Math.abs(pts - clock) < 3000000) {
                            long skipped = first * 1000000L / Math.max(1, format.sampleRate * format.channelCount * 2);
                            sample(data, first, data.position(), format, now * 1000 + pts - clock + skipped);
                        }
                        return done;
                    }
                };
            }
        };
    }
}

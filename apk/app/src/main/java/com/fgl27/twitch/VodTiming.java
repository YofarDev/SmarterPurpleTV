package com.fgl27.twitch;

// Pure timing math. A positive offset advances the secondary recording.
final class VodTiming {
    static long origin(long start, long segmentOrigin) {
        long gap = segmentOrigin - start;
        return gap > -60000 && gap < 21600000 ? segmentOrigin : start;
    }

    static float speed(long errorMs, float base) {
        if (Math.abs(errorMs) < 200) return base;
        return base * (errorMs > 0 ? 1.035f : .965f);
    }

    // Pearson correlation of 20 ms RMS envelopes. Reject silence, unrelated and repetitive audio.
    static int match(double[] main, double[] other) {
        double best = 0;
        int offset = 0;
        double[] scores = new double[301];
        for (int lag = -150; lag <= 150; lag++) {
            double x = 0, y = 0, xx = 0, yy = 0, xy = 0;
            int n = 0;
            for (int i = 0; i < main.length; i++) {
                int j = i + lag;
                if (j < 0 || j >= other.length || main[i] < 0 || other[j] < 0) continue;
                double a = main[i], b = other[j];
                x += a;
                y += b;
                xx += a * a;
                yy += b * b;
                xy += a * b;
                n++;
            }
            if (n < 200 || n * xx <= x * x || n * yy <= y * y) continue;
            double score = (n * xy - x * y) / Math.sqrt((n * xx - x * x) * (n * yy - y * y));
            scores[lag + 150] = score;
            if (score > best) {
                best = score;
                offset = lag;
            }
        }
        if (best < .72) return Integer.MIN_VALUE;
        for (int i = 0; i < scores.length; i++) {
            if (Math.abs(i - 150 - offset) > 5 && scores[i] > best - .08) return Integer.MIN_VALUE;
        }
        return offset * 20;
    }
}

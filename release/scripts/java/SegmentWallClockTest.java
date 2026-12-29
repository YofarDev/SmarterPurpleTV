package com.fgl27.twitch;

/* SegmentWallClock fixtures, values taken from a real Twitch VOD segment ID3 tag. */
public final class SegmentWallClockTest {

    private static int passed = 0;

    private static void check(long value, long expected, String label) {
        if (value != expected) throw new AssertionError(label + ": expected " + expected + " got " + value);
        passed++;
    }

    public static void main(String[] args) {
        String latency =
            "{\"cmd\":\"ld_lat_data\",\"broadc_r\":0,\"broadc_s\":0,\"ingest_r\":1795294535346,\"ingest_s\":0,\"transc_r\":1795294535487,\"transc_s\":1795294535612,\"stream_offset\":0}";

        check(SegmentWallClock.fromFrame("TXXX", latency), 1795294535487L, "TXXX ld_lat_data gives transc_r");
        check(SegmentWallClock.fromFrame("TDEN", "2026-11-21T20:55:35"), 1795294535000L, "TDEN is UTC with second precision");
        check(SegmentWallClock.fromFrame("TDTG", "2026-11-21T20:55:35"), 1795294535000L, "TDTG is read like TDEN");
        check(SegmentWallClock.fromFrame("TXXX", "{\"cmd\":\"other\"}"), 0L, "TXXX without transc_r is ignored");
        check(SegmentWallClock.fromFrame("TXXX", "{\"transc_r\":0}"), 0L, "zero transc_r is ignored");
        check(SegmentWallClock.fromFrame("TXXX", "{\"transc_r\":\"x\"}"), 0L, "non numeric transc_r is ignored");
        check(SegmentWallClock.fromFrame("TDEN", "not a date"), 0L, "broken TDEN is ignored");
        check(SegmentWallClock.fromFrame("TDEN", "1970-01-01T00:00:10"), 0L, "implausibly old TDEN is ignored");
        check(SegmentWallClock.fromFrame("TRCK", "77381"), 0L, "other frames are ignored");
        check(SegmentWallClock.fromFrame(null, latency), 0L, "null id is ignored");
        check(SegmentWallClock.fromFrame("TXXX", null), 0L, "null value is ignored");
        check(SegmentWallClock.isPrecise("TXXX") ? 1 : 0, 1, "TXXX is the precise source");
        check(SegmentWallClock.isPrecise("TDEN") ? 1 : 0, 0, "TDEN is not precise");

        // Two HLS renditions with different segment boundaries and a 90 s broadcaster outage.
        long epoch = SegmentWallClock.fromFrame("TDEN", "2026-12-29T00:00:00");
        long high = SegmentWallClock.fromFrame("TDEN", "2026-12-29T00:01:40") - 10000;
        long low = SegmentWallClock.fromFrame("TDEN", "2026-12-29T00:01:42") - 12000;
        check(VodTiming.origin(epoch, high), epoch + 90000, "ID3 restores removed gap");
        check(VodTiming.origin(epoch, high), VodTiming.origin(epoch, low), "rendition change retains origin");
        check(VodTiming.origin(epoch, 0), epoch, "missing ID3");
        check(VodTiming.origin(epoch, epoch + 86400000), epoch, "implausible discontinuity");
        check(VodTiming.speed(400, 1f) > 1f ? 1 : 0, 1, "late follower accelerates");
        check(VodTiming.speed(-400, 1f) < 1f ? 1 : 0, 1, "early follower slows");
        check(Math.round(VodTiming.speed(100, 1.5f) * 100), 150, "respect selected speed");
        double[] a = new double[450], b = new double[450];
        check(VodTiming.match(a, b), Integer.MIN_VALUE, "silence cannot match");
        java.util.Random random = new java.util.Random(1);
        for (int i = 0; i < a.length; i++) a[i] = random.nextDouble();
        for (int i = 24; i < b.length; i++) b[i] = a[i - 24] * 0.3;
        check(VodTiming.match(a, b), 480, "shared audio gain and delay");
        check(VodTiming.match(b, a), -480, "reverse delay");
        for (int i = 0; i < b.length; i++) b[i] = random.nextDouble();
        check(VodTiming.match(a, b), Integer.MIN_VALUE, "different broadcasts");
        for (int i = 0; i < b.length; i++) a[i] = b[i] = i % 20;
        check(VodTiming.match(a, b), Integer.MIN_VALUE, "ambiguous pattern");

        System.out.println(passed + " segment wall clock checks passed");
    }
}

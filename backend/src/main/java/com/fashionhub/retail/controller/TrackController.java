package com.fashionhub.retail.controller;

import com.fashionhub.retail.service.LinkVisitService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/track")
@RequiredArgsConstructor
@CrossOrigin
public class TrackController {

    private final LinkVisitService linkVisitService;

    /** Record a link click/visit (no auth). Call when someone opens the shared link. */
    @PostMapping("/visit")
    public ResponseEntity<Void> visit(@RequestBody(required = false) Map<String, String> body) {
        String visitorKey = body != null && body.containsKey("visitorKey") ? body.get("visitorKey") : null;
        if (visitorKey == null || visitorKey.isBlank()) {
            return ResponseEntity.badRequest().build();
        }
        String source = body != null ? body.get("source") : null;
        String ref = body != null ? body.get("ref") : null;
        linkVisitService.recordVisit(visitorKey, source, ref);
        return ResponseEntity.ok().build();
    }

    /** Record that this visitor logged in ("joined"). Call after successful login. */
    @PostMapping("/joined")
    public ResponseEntity<Void> joined(@RequestBody Map<String, Object> body) {
        String visitorKey = body != null && body.containsKey("visitorKey") ? String.valueOf(body.get("visitorKey")) : null;
        Long userId = body != null && body.containsKey("userId") ? ((Number) body.get("userId")).longValue() : null;
        if (visitorKey == null || visitorKey.isBlank() || userId == null) {
            return ResponseEntity.badRequest().build();
        }
        linkVisitService.recordJoined(visitorKey, userId);
        return ResponseEntity.ok().build();
    }

    /** Get stats: totalClicks, uniqueVisitors, totalJoined. Requires auth. */
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Long>> stats() {
        return ResponseEntity.ok(linkVisitService.getStats());
    }
}

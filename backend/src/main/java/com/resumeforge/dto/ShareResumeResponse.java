package com.resumeforge.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class ShareResumeResponse {
    private String shareUrl;
    private String shareToken;
    private String visibility;
    private LocalDateTime expiresAt;
}

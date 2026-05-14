package com.resumeforge.dto;

import lombok.*;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class ShareResumeRequest {
    private String visibility;
    private String password;
}

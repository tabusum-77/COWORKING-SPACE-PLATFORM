package com.coworkhub.service;

import org.springframework.web.multipart.MultipartFile;

public interface UploadService {
    String uploadImage(MultipartFile file);
    void deleteImage(String publicId);
}

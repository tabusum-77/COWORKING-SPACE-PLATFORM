package com.coworkhub.controller;

import com.coworkhub.dto.response.ApiResponse;
import com.coworkhub.entity.Coupon;
import com.coworkhub.repository.CouponRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/coupons")
public class CouponController {

    @Autowired
    private CouponRepository couponRepository;

    @GetMapping("/validate")
    public ResponseEntity<ApiResponse<Coupon>> validateCoupon(
            @RequestParam String code,
            @RequestParam BigDecimal amount
    ) {
        Optional<Coupon> opt = couponRepository.findByCodeIgnoreCaseAndActiveTrue(code);

        if (opt.isEmpty()) {
            return ResponseEntity.badRequest().body(ApiResponse.<Coupon>builder()
                    .success(false)
                    .message("Promo code is invalid or inactive")
                    .build());
        }

        Coupon c = opt.get();

        if (c.getExpiryDate() != null && c.getExpiryDate().isBefore(LocalDateTime.now())) {
            return ResponseEntity.badRequest().body(ApiResponse.<Coupon>builder()
                    .success(false)
                    .message("Promo code has expired")
                    .build());
        }

        if (c.getMinBookingAmount() != null && amount.compareTo(c.getMinBookingAmount()) < 0) {
            return ResponseEntity.badRequest().body(ApiResponse.<Coupon>builder()
                    .success(false)
                    .message("Minimum booking amount of ₹" + c.getMinBookingAmount() + " is required to apply this coupon")
                    .build());
        }

        return ResponseEntity.ok(ApiResponse.<Coupon>builder()
                .success(true)
                .message("Promo code applied successfully!")
                .data(c)
                .build());
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<Coupon>>> getAllCoupons() {
        List<Coupon> list = couponRepository.findAll();
        return ResponseEntity.ok(ApiResponse.<List<Coupon>>builder()
                .success(true)
                .message("Coupons retrieved")
                .data(list)
                .build());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Coupon>> createCoupon(@RequestBody Coupon coupon) {
        Coupon saved = couponRepository.save(coupon);
        return ResponseEntity.ok(ApiResponse.<Coupon>builder()
                .success(true)
                .message("Coupon created successfully")
                .data(saved)
                .build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> deleteCoupon(@PathVariable Long id) {
        couponRepository.deleteById(id);
        return ResponseEntity.ok(ApiResponse.<String>builder()
                .success(true)
                .message("Coupon deleted successfully")
                .build());
    }
}

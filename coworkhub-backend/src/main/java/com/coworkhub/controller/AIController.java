package com.coworkhub.controller;

import com.coworkhub.dto.response.ApiResponse;
import com.coworkhub.entity.Workspace;
import com.coworkhub.repository.WorkspaceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/ai")
public class AIController {

    @Autowired
    private WorkspaceRepository workspaceRepository;

    @PostMapping("/chat")
    public ResponseEntity<ApiResponse<Map<String, String>>> handleChat(@RequestBody Map<String, String> request) {
        String message = request.getOrDefault("message", "").toLowerCase().trim();
        String reply;

        if (message.contains("recommend") || message.contains("suggest") || message.contains("find") || message.contains("available")) {
            List<Workspace> workspaces = workspaceRepository.findAll().stream()
                    .filter(Workspace::isActive)
                    .limit(3)
                    .collect(Collectors.toList());
            
            StringBuilder sb = new StringBuilder("Here are some highly recommended workspaces for you:\n\n");
            for (Workspace w : workspaces) {
                sb.append("🏢 **").append(w.getName()).append("** (").append(w.getCategory().name().replace("_", " ")).append(")\n")
                  .append("📍 Location: ").append(w.getAddress()).append(", ").append(w.getCity()).append("\n")
                  .append("💰 Price: ₹").append(w.getPricePerDay()).append("/day\n")
                  .append("⭐ Rating: ").append(w.getAverageRating()).append("/5.0\n\n");
            }
            reply = sb.toString();
        } else if (message.contains("book") || message.contains("process") || message.contains("how to")) {
            reply = "To book a workspace:\n" +
                    "1. Navigate to the **Workspaces** section.\n" +
                    "2. Select your desired space and click **View Details**.\n" +
                    "3. Choose the start date, end date, and number of seats.\n" +
                    "4. Click **Book Now**, check the summary, and proceed to the **Payment Page**.\n" +
                    "5. After successful payment, your booking is submitted to the administrator for quick approval!";
        } else if (message.contains("pay") || message.contains("payment") || message.contains("gst") || message.contains("charge")) {
            reply = "We support multiple secure payment methods:\n" +
                    "- **UPI** (GPay, PhonePe, Paytm)\n" +
                    "- **Credit/Debit Cards** (Visa, MasterCard, RuPay)\n" +
                    "- **Net Banking** (All major Indian banks)\n" +
                    "- **Wallets** (Paytm, Mobikwik)\n\n" +
                    "Note: Payments include standard 18% GST and a small service charge. Once paid, you can immediately download the booking invoice PDF from your dashboard.";
        } else if (message.contains("status") || message.contains("my booking") || message.contains("bookings")) {
            reply = "You can track the live status of all your reservations in the **My Bookings** section of your User Dashboard. Statuses include:\n" +
                    "- **PENDING**: Submitted and awaiting admin approval.\n" +
                    "- **CONFIRMED**: Approved and ready for your visit!\n" +
                    "- **HOLD**: Temporarily held by administration.\n" +
                    "- **CANCELLED/REJECTED**: Cancelled or rejected requests.";
        } else if (message.contains("compare")) {
            reply = "We offer a diverse range of workspaces designed for maximum focus and collaboration:\n" +
                    "- **Hot Desks (Open Desk)**: Flexible seating, ideal for freelancers (from ₹750/day).\n" +
                    "- **Private Cabins**: Lockable space for small teams (from ₹2500/day).\n" +
                    "- **Conference Halls**: High-tech setups for board meetings (from ₹6000/day).\n\n" +
                    "All options include premium ergonomic chairs, high-speed Wi-Fi, air conditioning, and complimentary gourmet coffee!";
        } else if (message.contains("faq") || message.contains("question") || message.contains("refund")) {
            reply = "### Frequently Asked Questions:\n" +
                    "**Q: Can I cancel a booking?**\n" +
                    "A: Yes, you can cancel any pending or upcoming booking. Refund is processed automatically if already paid.\n\n" +
                    "**Q: Do you offer 24/7 access?**\n" +
                    "A: Yes, our premium workspaces feature secure keycard access available 24/7.\n\n" +
                    "**Q: Is parking available?**\n" +
                    "A: Most of our locations offer free valet parking or street parking.";
        } else if (message.contains("support") || message.contains("contact") || message.contains("help")) {
            reply = "For immediate business support or custom enterprise requirements, you can submit an inquiry through the **Help Center** or **Contact Us** page. Our sales team will get back to you within 2 business hours.";
        } else {
            reply = "Hello! I am your Alpha SpaceX AI Assistant. I can help you with:\n" +
                    "- Recommending premium workspaces\n" +
                    "- Explaining the booking and payment process\n" +
                    "- Tracking reservation status\n" +
                    "- Comparing space categories and pricing\n\n" +
                    "Ask me anything, or click one of the quick action buttons below!";
        }

        Map<String, String> responseBody = new HashMap<>();
        responseBody.put("reply", reply);

        return ResponseEntity.ok(ApiResponse.<Map<String, String>>builder()
                .success(true)
                .message("Chat message processed")
                .data(responseBody)
                .build());
    }
}

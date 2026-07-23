package com.jobsync.be.module.user.enums;

public enum AccountStatus {
    PENDING_VERIFICATION,   // vừa register, chưa verify email
    ACTIVE,                 // hoạt động bình thường
    SUSPENDED,               // admin tạm khóa, CÓ THỂ mở lại — vi phạm policy, đang điều tra
    BANNED,                  // admin khóa vĩnh viễn, KHÔNG mở lại — vi phạm nghiêm trọng
    DEACTIVATED,             // user tự vô hiệu hóa account của mình
    LOCKED,                  // hệ thống tự khóa do security — quá nhiều lần login fail
}
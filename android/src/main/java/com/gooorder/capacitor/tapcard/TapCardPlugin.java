package com.gooorder.capacitor.tapcard;

import com.getcapacitor.Logger;

public class TapCardPlugin {

    public String echo(String value) {
        Logger.info("Echo", value);
        return value;
    }
}
